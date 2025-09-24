import * as React from "react"

import { cn } from "../../lib/utils"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
      <div
        data-slot="card"
        className={cn('rounded-lg border bg-white shadow-sm p-4 flex flex-col', className)}
        {...props}
      />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
      <div
        data-slot="card-header"
        className={cn('mb-3 flex items-start justify-between gap-2', className)}
        {...props}
      />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
      <h3
        data-slot="card-title"
        className={cn('text-base font-semibold leading-tight', className)}
        {...props}
      />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
      <p
        data-slot="card-description"
        className={cn('text-sm text-gray-500', className)}
        {...props}
      />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
      <div
        data-slot="card-content"
        className={cn('flex-1', className)}
        {...props}
      />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
      <div
        data-slot="card-footer"
        className={cn('mt-4 pt-3 border-t flex items-center justify-end gap-2', className)}
        {...props}
      />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
