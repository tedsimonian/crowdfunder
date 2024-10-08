"use client";

import { useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Textarea } from "~/components/ui/textarea";

import { useProjectStoreContext } from "~/app/(private-pages)/dashboard/_hooks/use-project-store-context";
import { BudgetPhase } from "~/server/db/schema";

const budgetItemSchema = z.object({
  category: z.string().min(1, "Category is required"),
  description: z.string().optional(),
  phase: z.nativeEnum(BudgetPhase),
  estimatedCost: z.number().min(0, "Cost must be a positive number"),
  currency: z.string().min(1, "Currency is required"),
});

const fundingSchema = z.object({
  goalAmount: z.number().min(1, "Goal amount is required"),
  budgetItems: z.array(budgetItemSchema),
});

type FundingFormData = z.infer<typeof fundingSchema>;

const taxOptions = [
  { value: 0, label: "0%" },
  { value: 0.05, label: "5%" },
  { value: 0.1, label: "10%" },
  { value: 0.15, label: "15%" },
  { value: 0.25, label: "25%" },
];

const marginOfErrorOptions = [
  { value: 0, label: "0%" },
  { value: 0.05, label: "5%" },
  { value: 0.1, label: "10%" },
  { value: 0.15, label: "15%" },
  { value: 0.2, label: "20%" },
];

const FundingForm = () => {
  const { funding, project } = useProjectStoreContext((state) => state);
  const { updateProgress } = project;
  const { updateBudgets, updateBudget, updateAll } = funding;

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [tax, setTax] = useState(0);
  const [marginOfError, setMarginOfError] = useState(0.1);

  const form = useForm<FundingFormData>({
    resolver: zodResolver(fundingSchema),
    defaultValues: {
      goalAmount: funding.goalAmount ?? 0,
      budgetItems: funding.budgets ?? [],
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: "budgetItems",
  });

  const handleAddOrUpdateBudgetItem = () => {
    if (editingIndex !== null) {
      const updatedBudget = {
        category: form.getValues(`budgetItems.${editingIndex}.category`),
        description: form.getValues(`budgetItems.${editingIndex}.description`),
        phase: form.getValues(`budgetItems.${editingIndex}.phase`),
        estimatedCost: form.getValues(
          `budgetItems.${editingIndex}.estimatedCost`,
        ),
        currency: form.getValues(`budgetItems.${editingIndex}.currency`),
      };

      const parsedBudget = budgetItemSchema.safeParse(updatedBudget);

      if (parsedBudget.success) {
        update(editingIndex, parsedBudget.data);
        updateBudget(`${editingIndex}`, parsedBudget.data);
        setEditingIndex(null);
      } else {
        console.error("Invalid budget item:", parsedBudget.error);
      }
    } else {
      const newBudget = {
        category: form.getValues(`budgetItems.${fields.length}.category`),
        description: form.getValues(`budgetItems.${fields.length}.description`),
        phase: form.getValues(`budgetItems.${fields.length}.phase`),
        estimatedCost: form.getValues(
          `budgetItems.${fields.length}.estimatedCost`,
        ),
        currency: form.getValues(`budgetItems.${fields.length}.currency`),
      };

      const parsedBudget = budgetItemSchema.safeParse(newBudget);

      if (parsedBudget.success) {
        append(parsedBudget.data);
        updateBudgets([...funding.budgets, parsedBudget.data]);
      } else {
        console.error("Invalid budget item:", parsedBudget.error);
      }
    }
    setIsDialogOpen(false);
  };

  const openEditDialog = (index: number) => {
    setEditingIndex(index);
    setIsDialogOpen(true);
  };

  const onSubmit = async (data: FundingFormData) => {
    updateAll({
      goalAmount: data.goalAmount,
      budgets: data.budgetItems,
    });
    updateProgress("funding", 100);
    // Here you would typically call a server action to save the data
    // For example: await saveFundingInfo(data)
  };

  const formData = form.watch();

  const calculateTotals = useMemo(() => {
    const subtotal = formData.budgetItems.reduce(
      (sum, item) => sum + item.estimatedCost,
      0,
    );
    const fundmeisterFee = subtotal * 0.05; // 5% fee
    const taxAmount = (subtotal + fundmeisterFee) * tax;
    const marginOfErrorAmount =
      (subtotal + fundmeisterFee + taxAmount) * marginOfError;
    const total = subtotal + fundmeisterFee + taxAmount + marginOfErrorAmount;
    return { subtotal, fundmeisterFee, taxAmount, marginOfErrorAmount, total };
  }, [formData, tax, marginOfError]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="goalAmount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Funding goal</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(parseFloat(e.target.value))}
                  placeholder="Enter amount"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                Project budget (Optional)
              </h3>
              <p className="text-sm text-muted-foreground">
                Determine the various costs to bring your project to life.
              </p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">Add Budget Item</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {editingIndex !== null ? "Edit" : "Add"} Budget Item
                  </DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <FormField
                    control={form.control}
                    name={`budgetItems.${editingIndex ?? fields.length}.category`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`budgetItems.${editingIndex ?? fields.length}.description`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description (Optional)</FormLabel>
                        <FormControl>
                          <Textarea {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`budgetItems.${editingIndex ?? fields.length}.phase`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phase</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a phase" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="FUNDING">Funding</SelectItem>
                            <SelectItem value="MAKING">Making</SelectItem>
                            <SelectItem value="FULFILLING">
                              Fulfilling
                            </SelectItem>
                            <SelectItem value="OTHER">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`budgetItems.${editingIndex ?? fields.length}.estimatedCost`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Estimated Cost</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseFloat(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button onClick={handleAddOrUpdateBudgetItem}>
                    {editingIndex !== null ? "Update" : "Add"}
                  </Button>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          {fields.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Description (optional)</TableHead>
                  <TableHead>Phase</TableHead>
                  <TableHead className="text-right">Estimated Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fields.map((field, index) => (
                  <TableRow
                    key={field.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => openEditDialog(index)}
                  >
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          remove(index);
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </TableCell>
                    <TableCell>
                      {form.watch(`budgetItems.${index}.category`)}
                    </TableCell>
                    <TableCell>
                      {form.watch(`budgetItems.${index}.description`)}
                    </TableCell>
                    <TableCell>
                      {form.watch(`budgetItems.${index}.phase`)}
                    </TableCell>
                    <TableCell className="text-right">
                      $
                      {form
                        .watch(`budgetItems.${index}.estimatedCost`)
                        .toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center text-muted-foreground">
              No budget items added yet.
            </p>
          )}

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>${calculateTotals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Fundmeister Fee (5%)</span>
              <span>${calculateTotals.fundmeisterFee.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Tax</span>
              <Select
                value={tax.toString()}
                onValueChange={(value) => setTax(parseFloat(value))}
              >
                <SelectTrigger className="w-[100px]">
                  <SelectValue placeholder="Select tax" />
                </SelectTrigger>
                <SelectContent>
                  {taxOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value.toString()}
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span>${calculateTotals.taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Margin of Error</span>
              <Select
                value={marginOfError.toString()}
                onValueChange={(value) => setMarginOfError(parseFloat(value))}
              >
                <SelectTrigger className="w-[100px]">
                  <SelectValue placeholder="Select margin" />
                </SelectTrigger>
                <SelectContent>
                  {marginOfErrorOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value.toString()}
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span>${calculateTotals.marginOfErrorAmount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between font-bold">
              <span>Total</span>
              <span>${calculateTotals.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <Button type="submit">Save Funding Info</Button>
      </form>
    </Form>
  );
};

export default FundingForm;
