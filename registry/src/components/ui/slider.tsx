"use client";

import { useFormReset } from "@/hooks/use-form-reset";

import * as React from "react";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { mergeClassName } from "@/lib/utils";

type SliderProps<Value extends number | readonly number[] = number | readonly number[]> =
  SliderPrimitive.Root.Props<Value> & {
    /**
     * Accessible names applied to the thumb inputs in value order.
     * Provide one label for a single-value slider and one per thumb for a range.
     */
    thumbLabels?: readonly string[];
    /** Formats each thumb's value for assistive technology. */
    getAriaValueText?: SliderPrimitive.Thumb.Props["getAriaValueText"];
  };

function Slider<Value extends number | readonly number[]>({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  defaultValue,
  min = 0,
  max = 100,
  orientation = "horizontal",
  thumbLabels,
  getAriaValueText,
  value,
  ...props
}: SliderProps<Value>) {
  const reset = useFormReset<HTMLDivElement>(value !== undefined, props.ref, props.form);
  const values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : typeof value === "number"
          ? [value]
          : Array.isArray(defaultValue)
            ? defaultValue
            : typeof defaultValue === "number"
              ? [defaultValue]
              : [min],
    [defaultValue, min, value],
  );

  const slider = (
    <SliderPrimitive.Root
      key={reset.key}
      data-slot="slider"
      aria-label={values.length > 1 ? ariaLabel : undefined}
      aria-labelledby={values.length > 1 ? ariaLabelledBy : undefined}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation={orientation}
      thumbAlignment="edge"
      className={mergeClassName<SliderPrimitive.Root.State>(
        "relative flex w-full touch-none items-center select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
      ref={reset.ref}
    >
      <SliderPrimitive.Control
        onPointerDownCapture={(event) => {
          // A disabled fieldset disables the native thumb but not the track.
          if (event.currentTarget.querySelector("input:disabled")) event.preventDefault();
        }}
        data-slot="slider-control"
        className="relative flex grow touch-none items-center select-none data-[orientation=horizontal]:h-11 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-11 data-[orientation=vertical]:justify-center"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-[var(--neu-radius-control)] border border-[color:var(--neu-edge)] bg-[var(--neu-surface)] [box-shadow:var(--neu-shadow-inset)] data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2 data-[orientation=vertical]:grow-0"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="rounded-[inherit] bg-[var(--primary)] data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            aria-label={thumbLabels?.[index] ?? (values.length === 1 ? ariaLabel : undefined)}
            aria-labelledby={
              values.length === 1 && thumbLabels?.[index] === undefined ? ariaLabelledBy : undefined
            }
            getAriaValueText={getAriaValueText}
            data-slot="slider-thumb"
            key={index}
            index={index}
            className="relative block size-5 shrink-0 rounded-full border border-[color:var(--neu-edge)] bg-[var(--neu-surface)] [background-image:var(--neu-fill-raised)] [box-shadow:var(--neu-shadow-raised-sm)] after:absolute after:inset-1.5 after:rounded-full after:bg-[var(--neu-accent-ink)] outline-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-[var(--ring)] transition-[box-shadow] duration-[var(--neu-duration)] motion-reduce:transition-none active:[box-shadow:var(--neu-shadow-inset)] disabled:pointer-events-none disabled:opacity-50"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
  return props.dir === "rtl" || props.dir === "ltr" ? (
    <DirectionProvider direction={props.dir}>{slider}</DirectionProvider>
  ) : (
    slider
  );
}

export { Slider };
