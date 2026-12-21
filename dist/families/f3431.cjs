const {createElement}=require("react");
const {LinearWeatherTemperatureQuarter}=require("../icons/LinearWeatherTemperatureQuarter.cjs");
const styles={linear:LinearWeatherTemperatureQuarter};
function TemperatureQuarter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureQuarter=TemperatureQuarter;
