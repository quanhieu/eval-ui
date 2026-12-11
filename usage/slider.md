import { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb } from "@ui-sdk/react/slider"

<Slider value={val} min={0} max={100} onValueChange={setVal} className="eu-slider">
  <SliderControl className="eu-slider-ctrl">
    <SliderTrack className="eu-slider-track">
      <SliderIndicator className="eu-slider-fill" />
      <SliderThumb className="eu-slider-thumb" />
    </SliderTrack>
  </SliderControl>
</Slider>