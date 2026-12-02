<?php

declare(strict_types=1);

use PhpCsFixer\Fixer\Comment\HeaderCommentFixer;
use Symplify\EasyCodingStandard\Config\ECSConfig;

return static function (ECSConfig $ecsConfig): void {
    $ecsConfig->ruleWithConfiguration(HeaderCommentFixer::class, [
        'header' => "Plenta Tooltip Bundle for Contao Open Source CMS\n\n@copyright     Copyright (c) 2023, Plenta.io\n@author        Plenta.io <https://plenta.io>\n@license       LGPL\n@link          https://github.com/plenta/",
        'comment_type' => 'PHPDoc',
        'location' => 'after_declare_strict',
        'separate' => 'both',
    ]);
};
