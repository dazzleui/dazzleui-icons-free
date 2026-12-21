const {createElement}=require("react");
const {LinearWeatherTemperatureSnow}=require("../icons/LinearWeatherTemperatureSnow.cjs");
const styles={linear:LinearWeatherTemperatureSnow};
function TemperatureSnow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureSnow=TemperatureSnow;
