const {createElement}=require("react");
const {LinearWeatherTemperatureList}=require("../icons/LinearWeatherTemperatureList.cjs");
const styles={linear:LinearWeatherTemperatureList};
function TemperatureList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TemperatureList=TemperatureList;
