const {createElement}=require("react");
const {LinearWeatherHurricaneAlt1}=require("../icons/LinearWeatherHurricaneAlt1.cjs");
const styles={linear:LinearWeatherHurricaneAlt1};
function HurricaneAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HurricaneAlt1=HurricaneAlt1;
