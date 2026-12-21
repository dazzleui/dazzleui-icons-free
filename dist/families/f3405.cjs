const {createElement}=require("react");
const {LinearWeatherDroplets}=require("../icons/LinearWeatherDroplets.cjs");
const styles={linear:LinearWeatherDroplets};
function Droplets({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Droplets=Droplets;
