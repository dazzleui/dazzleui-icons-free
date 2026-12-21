const {createElement}=require("react");
const {LinearWeatherMoonCloud}=require("../icons/LinearWeatherMoonCloud.cjs");
const styles={linear:LinearWeatherMoonCloud};
function MoonCloud({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoonCloud=MoonCloud;
