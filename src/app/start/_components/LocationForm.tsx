import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { queryTypes, useQueryStates } from 'next-usequerystate';
import { zodResolver } from '@hookform/resolvers/zod';
import { TRPCError } from '@trpc/server';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import * as z from 'zod';

import FormSelect from '../form/FormSelect';
import FormWizardBackButton from '../form/FormWizardBackButton';
import FormWizardNextButton from '../form/FormWizardNextButton';

import { StartFormData } from '~/pages/start';
import { useWizard } from '~/hooks';
import { inferMutationInput, OptionObjectType } from 'types';
import { trpc } from '~/trpc';

import _countries from '~/data/countries.json';

type InputData = {
    location: OptionObjectType;
};

const schema = z.object({
    location: z.object({
        id: z.string(),
        name: z.string(),
        value: z.string(),
    }, {
        required_error: 'Please select a location',
        invalid_type_error: 'Please select a location',
    }),
});

const LocationForm = () => {
    const router = useRouter();
    const [isProcessing, setIsProcessing] = React.useState(false);
    const { handleBack, activePageIndex, steps, store, updateStore } = useWizard<StartFormData>();
    const { mutate, isError, error } = trpc.useMutation([ 'project.create-start' ], {
        onSuccess(data) {
            const { id: pid, title } = data;
            setIsProcessing(false);
            toast.success(`${title} created`);
            router.push(`/profile/projects/${pid}`);
        },
        onError() {
            setIsProcessing(false);
            toast.error('Something went wrong. Please contact support if this issue persists.');
        },
    });

    const countries = _countries.map(country => ({
        id: country.code,
        name: country.name,
        value: country.code
    }));

    const locationDef = store?.location;

    const [ , setFormQuery ] = useQueryStates({
        location: queryTypes.json().withDefault(locationDef),
    });

    const defaultValues = {
        location: locationDef,
    };

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<InputData>({
        resolver: zodResolver(schema),
        defaultValues
    });

    useEffect(() => {
        const handleLoginRedirect = () => {
            router.push({
                pathname: '/auth/login',
                query: {
                    callbackUrl: router.asPath,
                }
            });
        };

        if (isError && error.message === 'UNAUTHORIZED') {
            handleLoginRedirect();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isError, router]);

    const onSubmit = (data: InputData) => {
        setIsProcessing(true);
        setFormQuery({
            location: data.location,
        });
        updateStore((previousState) => ({
            ...previousState,
            ...data
        }));

        const dataInput: inferMutationInput<'project.create-start'> = {
            title: store.title,
            subtitle: store?.subtitle || '',
            category: store.category.value,
            subcategory: store.subcategory.value,
            location: data.location.value as string,
        };

        mutate(dataInput);
    };

    return (
        <div className="mt-5">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 grid-rows-1 lg:grid-cols-2 lg:space-x-5 lg:space-y-0">
                    <FormSelect
                        name="location"
                        label="Country that project is located in"
                        emptyName="Select a location..."
                        combobox
                        control={control}
                        options={countries}
                        errors={errors}
                    />
                </div>
                {
                    isError && <div className="text-red-500 mt-2">{(error as unknown as TRPCError)?.message}</div>
                }
                <div className="flex flex-row justify-between items-center my-5">
                    <FormWizardBackButton
                        onClick={handleBack}
                        disabled={isSubmitting}
                        isFirstStep={activePageIndex !== 0}
                    />
                    <FormWizardNextButton
                        disabled={isSubmitting || isProcessing}
                        isLastStep={activePageIndex === (steps as number) - 1}
                    />
                </div>
            </form>
        </div>
    );
};

export default LocationForm;
