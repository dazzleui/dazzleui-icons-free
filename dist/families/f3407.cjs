const {createElement}=require("react");
const {LinearWeatherHeatAlt}=require("../icons/LinearWeatherHeatAlt.cjs");
const styles={linear:LinearWeatherHeatAlt};
function HeatAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HeatAlt=HeatAlt;
