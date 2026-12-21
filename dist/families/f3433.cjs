const {createElement}=require("react");
const {LinearWeatherTemperatureSun}=require("../icons/LinearWeatherTemperatureSun.cjs");
const styles={linear:LinearWeatherTemperatureSun};
function TemperatureSun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureSun=TemperatureSun;
