const {createElement}=require("react");
const {LinearWeatherSunHaze}=require("../icons/LinearWeatherSunHaze.cjs");
const styles={linear:LinearWeatherSunHaze};
function SunHaze({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SunHaze=SunHaze;
