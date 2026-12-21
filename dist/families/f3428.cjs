const {createElement}=require("react");
const {LinearWeatherTemperatureHigh}=require("../icons/LinearWeatherTemperatureHigh.cjs");
const styles={linear:LinearWeatherTemperatureHigh};
function TemperatureHigh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureHigh=TemperatureHigh;
