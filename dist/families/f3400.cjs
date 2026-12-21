const {createElement}=require("react");
const {LinearWeatherClouds}=require("../icons/LinearWeatherClouds.cjs");
const styles={linear:LinearWeatherClouds};
function Clouds({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Clouds=Clouds;
