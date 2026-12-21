const {createElement}=require("react");
const {LinearWeatherSunDust}=require("../icons/LinearWeatherSunDust.cjs");
const styles={linear:LinearWeatherSunDust};
function SunDust({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SunDust=SunDust;
