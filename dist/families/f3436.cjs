const {createElement}=require("react");
const {LinearWeatherWaterArrowUp}=require("../icons/LinearWeatherWaterArrowUp.cjs");
const styles={linear:LinearWeatherWaterArrowUp};
function WaterArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WaterArrowUp=WaterArrowUp;
