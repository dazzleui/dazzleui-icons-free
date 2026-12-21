const {createElement}=require("react");
const {LinearWeatherSnow}=require("../icons/LinearWeatherSnow.cjs");
const styles={linear:LinearWeatherSnow};
function Snow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Snow=Snow;
