const {createElement}=require("react");
const {LinearWeatherTemperatureHalf}=require("../icons/LinearWeatherTemperatureHalf.cjs");
const styles={linear:LinearWeatherTemperatureHalf};
function TemperatureHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureHalf=TemperatureHalf;
