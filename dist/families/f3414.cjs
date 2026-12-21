const {createElement}=require("react");
const {LinearWeatherRainbow}=require("../icons/LinearWeatherRainbow.cjs");
const styles={linear:LinearWeatherRainbow};
function Rainbow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Rainbow=Rainbow;
