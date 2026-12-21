const {createElement}=require("react");
const {LinearWeatherSunrise}=require("../icons/LinearWeatherSunrise.cjs");
const styles={linear:LinearWeatherSunrise};
function Sunrise({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sunrise=Sunrise;
