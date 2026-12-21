const {createElement}=require("react");
const {LinearWeatherHurricaneAlt}=require("../icons/LinearWeatherHurricaneAlt.cjs");
const styles={linear:LinearWeatherHurricaneAlt};
function HurricaneAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HurricaneAlt=HurricaneAlt;
