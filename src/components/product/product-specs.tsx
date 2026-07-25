import { ProductSpecs as ProductSpecsType } from "@/types";

interface ProductSpecsProps {
  specs: ProductSpecsType;
}

const specLabels: Record<keyof ProductSpecsType, string> = {
  driverSize: "Driver Size",
  batteryLife: "Battery Life",
  chargingCase: "Charging Case",
  bluetooth: "Bluetooth",
  waterResistance: "Water Resistance",
  weight: "Weight",
  microphone: "Microphone",
  codecs: "Audio Codecs",
};

export function ProductSpecs({ specs }: ProductSpecsProps) {
  return (
    <div className="rounded-2xl border border-border/50 overflow-hidden">
      <div className="bg-muted/30 px-6 py-4">
        <h3 className="font-semibold">Technical Specifications</h3>
      </div>
      <dl className="divide-y divide-border/50">
        {Object.entries(specs).map(([key, value]) => (
          <div key={key} className="flex justify-between px-6 py-4 text-sm">
            <dt className="text-muted-foreground">
              {specLabels[key as keyof ProductSpecsType]}
            </dt>
            <dd className="font-medium text-right">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
