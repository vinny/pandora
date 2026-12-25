<?php

declare(strict_types=1);

$styleRoot = dirname(__DIR__);
$templateDir = $styleRoot . DIRECTORY_SEPARATOR . 'template';

$phpbbRoot = $argv[1] ?? getenv('PHPBB_ROOT') ?: realpath($styleRoot . '/../..');
if (!$phpbbRoot || !is_file($phpbbRoot . '/vendor/autoload.php')) {
	fwrite(STDERR, "ERROR: phpBB 4 root not found (expected vendor/autoload.php in: " . ($phpbbRoot ?: 'null') . ")\n");
	exit(1);
}

define('IN_PHPBB', true);
require $phpbbRoot . '/vendor/autoload.php';
require $phpbbRoot . '/phpbb/class_loader.php';
(new \phpbb\class_loader('phpbb\\', $phpbbRoot . '/phpbb/', 'php'))->register();

$prosilverTemplateDir = $phpbbRoot . '/styles/prosilver/template';
$loaderPaths = [$templateDir];
if (is_dir($prosilverTemplateDir)) {
	$loaderPaths[] = $prosilverTemplateDir;
}

$loader = new \Twig\Loader\FilesystemLoader($loaderPaths);
$filesystem = new \phpbb\filesystem\filesystem();
$request = new \phpbb\request\request(new \phpbb\request\type_cast_helper(), true);
$pathHelper = new \phpbb\path_helper(
	new \phpbb\symfony_request($request),
	$request,
	$phpbbRoot . '/',
	'php'
);
$config = new \phpbb\config\config(['load_tplcompile' => 0]);
$assetsBag = new \phpbb\template\assets_bag();
$context = new \phpbb\template\context();

$env = new \phpbb\template\twig\environment(
	$assetsBag,
	$config,
	$filesystem,
	$pathHelper,
	false,
	null,
	$loader,
	null,
	['autoescape' => false, 'debug' => false]
);

$env->addExtension(new \phpbb\template\twig\extension($context, $env, null));
$env->setLexer(new \phpbb\template\twig\lexer($env));

// Register stub functions provided by separate Symfony/phpBB extensions at runtime
$env->addFunction(new \Twig\TwigFunction('Icon', static fn() => ''));
$env->addFunction(new \Twig\TwigFunction('path', static fn() => ''));

$warnings = [];
set_error_handler(static function (int $severity, string $message, string $file, int $line) use (&$warnings): bool {
	if ($severity === E_USER_DEPRECATED || $severity === E_DEPRECATED) {
		$warnings[] = $message;
		return true;
	}
	return false;
});

$files = glob($templateDir . '/*.html') ?: [];
sort($files);

$errors = 0;
foreach ($files as $file) {
	$name = basename($file);
	$code = file_get_contents($file);
	if ($code === false) {
		fwrite(STDERR, "ERROR: Unable to read template/{$name}\n");
		$errors++;
		continue;
	}

	try {
		$source = new \Twig\Source($code, $name, $file);
		$tokens = $env->tokenize($source);
		$env->parse($tokens);
	} catch (\Twig\Error\SyntaxError $e) {
		fwrite(STDERR, "ERROR: template/{$name}:{$e->getTemplateLine()}: {$e->getRawMessage()}\n");
		$errors++;
	} catch (\Throwable $e) {
		fwrite(STDERR, "ERROR: template/{$name}: {$e->getMessage()}\n");
		$errors++;
	}
}

restore_error_handler();

$uniqueWarnings = array_values(array_unique($warnings));
foreach ($uniqueWarnings as $warning) {
	fwrite(STDOUT, "WARNING: {$warning}\n");
}

$twigVersion = \Twig\Environment::VERSION;
if ($errors > 0) {
	fwrite(STDERR, "Twig syntax check failed with {$errors} error(s) (Twig {$twigVersion})\n");
	exit(1);
}

$warnCount = count($uniqueWarnings);
fwrite(STDOUT, "Twig syntax OK: " . count($files) . " templates parsed cleanly with phpBB 4 lexer (Twig {$twigVersion}, {$warnCount} warning(s))\n");
