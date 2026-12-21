const {createElement}=require("react");
const {LinearWeatherTemperatureArrowUp}=require("../icons/LinearWeatherTemperatureArrowUp.cjs");
const styles={linear:LinearWeatherTemperatureArrowUp};
function TemperatureArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureArrowUp=TemperatureArrowUp;
