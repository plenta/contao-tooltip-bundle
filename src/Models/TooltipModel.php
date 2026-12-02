<?php

declare(strict_types=1);

/**
 * Plenta Tooltip Bundle for Contao Open Source CMS
 *
 * @copyright     Copyright (c) 2023, Plenta.io
 * @author        Plenta.io <https://plenta.io>
 * @license       LGPL
 * @link          https://github.com/plenta/
 */

namespace Plenta\TooltipBundle\Models;

use Contao\ContentModel;
use Contao\Model;
use Contao\Model\Collection;

class TooltipModel extends Model
{
    protected static $strTable = 'tl_plenta_tooltip';

    /**
     * @return Collection<ContentModel>|null
     */
    public function getContentElements(): Collection|null
    {
        return ContentModel::findPublishedByPidAndTable($this->id, self::$strTable);
    }
}
