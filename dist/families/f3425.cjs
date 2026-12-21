const {createElement}=require("react");
const {LinearWeatherTemperatureEmpty}=require("../icons/LinearWeatherTemperatureEmpty.cjs");
const styles={linear:LinearWeatherTemperatureEmpty};
function TemperatureEmpty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureEmpty=TemperatureEmpty;
