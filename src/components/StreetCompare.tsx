import Compare from "@/components/Compare";

export default function StreetCompare() {
  return (
    <Compare
      left={{ src: "/work/camvid-street.png", label: "The street" }}
      right={{ src: "/work/camvid-model.png", label: "What the model sees" }}
      width={880}
      height={560}
      label="Compare the street photo with the model's labels"
    />
  );
}
