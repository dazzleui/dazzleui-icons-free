const {createElement}=require("react");
const {LinearWeatherSnowAlt}=require("../icons/LinearWeatherSnowAlt.cjs");
const styles={linear:LinearWeatherSnowAlt};
function SnowAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SnowAlt=SnowAlt;
