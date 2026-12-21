const {createElement}=require("react");
const {LinearWeatherTemperatureArrowDown}=require("../icons/LinearWeatherTemperatureArrowDown.cjs");
const styles={linear:LinearWeatherTemperatureArrowDown};
function TemperatureArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureArrowDown=TemperatureArrowDown;
