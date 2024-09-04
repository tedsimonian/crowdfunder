import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { queryTypes, useQueryStates } from 'next-usequerystate';
import * as z from 'zod';

import FormSelect from '../form/FormSelect';
import FormWizardBackButton from '../form/FormWizardBackButton';
import FormWizardNextButton from '../form/FormWizardNextButton';

import { useWizard } from '~/hooks';
import { CategoryType, SubcategoryType } from 'types';
import { StartFormData } from '~/pages/start';

import _categories from '~/data/_categories.json';

type InputData = {
    category: CategoryType;
    subcategory: SubcategoryType;
};

const schema = z.object({
    category: z.object({
        id: z.string(),
        name: z.string(),
        value: z.string(),
    }, {
        required_error: 'Please select a category',
        invalid_type_error: 'Please select a category',
    }),
    subcategory: z.object({
        id: z.string(),
        name: z.string(),
        value: z.string(),
    }, {
        required_error: 'Please select a subcategory',
        invalid_type_error: 'Please select a subcategory',
    })
});

const CategoryForm = () => {
    const { handleBack, handleNext, activePageIndex, steps, store, updateStore } = useWizard<StartFormData>();
    const categories = _categories as CategoryType[];

    const categoryDef = store?.category;
    const subcategoryDef = store?.subcategory;

    const [ , setFormQuery ] = useQueryStates({
        category: queryTypes.json().withDefault(categoryDef),
        subcategory: queryTypes.json().withDefault(subcategoryDef),
    });

    const defaultValues = {
        category: categoryDef,
        subcategory: subcategoryDef,
    };

    const {
        watch,
        control,
        handleSubmit,
        resetField,
        formState: { errors, isSubmitting },
    } = useForm<InputData>({
        resolver: zodResolver(schema),
        defaultValues
    });

    const watchCategory = watch('category');
    const subcategories = useMemo(() => categories.find(c => c.id === watchCategory?.id)?.subcategories || [], [ categories, watchCategory ]);

    const onCategorySelect = () => {
        resetField('subcategory');
    };

    const onSubmit = (data: InputData) => {
        setFormQuery({
            category: data.category,
            subcategory: data.subcategory,
        });
        updateStore((previousState) => ({
            ...previousState,
            ...data
        }));

        handleNext && handleNext();
    };

    return (
        <div className="mt-5">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 grid-rows-1 space-y-2 lg:grid-cols-2 lg:space-x-5 lg:space-y-0">
                    <FormSelect
                        name="category"
                        label="Category"
                        emptyName="Select a category..."
                        control={control}
                        options={categories}
                        errors={errors}
                        onSelect={onCategorySelect}
                    />
                    {
                        watchCategory && (
                            <FormSelect
                                name="subcategory"
                                label="Subcategory"
                                emptyName="Select a subcategory..."
                                control={control}
                                options={subcategories}
                                errors={errors}
                            />
                        )
                    }
                </div>
                <div className="flex flex-row justify-between items-center my-5">
                    <FormWizardBackButton
                        onClick={handleBack}
                        disabled={isSubmitting}
                        isFirstStep={activePageIndex !== 0}
                    />
                    <FormWizardNextButton
                        disabled={isSubmitting}
                        isLastStep={activePageIndex === (steps as number) - 1}
                    />
                </div>
            </form>
        </div>
    );
};

export default CategoryForm;
