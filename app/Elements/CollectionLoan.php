<?php

namespace App\Elements;

use CraftCms\Cms\Element\Eloquent\EloquentElement;

/** @extends EloquentElement<\App\Models\CollectionLoan> */
class CollectionLoan extends EloquentElement
{
    public static function modelClass(): string
    {
        return \App\Models\CollectionLoan::class;
    }

    public static function labelAttribute(): ?string
    {
        return 'object_title';
    }

    /** @return array<string, list<string>> */
    public function modelRules(): array
    {
        return [
            'object_title' => ['required', 'string', 'max:255'],
            'lender' => ['required', 'string', 'max:255'],
            'due_date' => ['required', 'date'],
        ];
    }
}
