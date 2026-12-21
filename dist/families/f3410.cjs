const {createElement}=require("react");
const {LinearWeatherHurricane}=require("../icons/LinearWeatherHurricane.cjs");
const styles={linear:LinearWeatherHurricane};
function Hurricane({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Hurricane=Hurricane;
