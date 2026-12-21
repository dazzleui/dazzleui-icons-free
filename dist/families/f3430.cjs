const {createElement}=require("react");
const {LinearWeatherTemperatureLow}=require("../icons/LinearWeatherTemperatureLow.cjs");
const styles={linear:LinearWeatherTemperatureLow};
function TemperatureLow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureLow=TemperatureLow;
