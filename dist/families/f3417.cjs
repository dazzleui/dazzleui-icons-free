const {createElement}=require("react");
const {LinearWeatherSnowBlowing}=require("../icons/LinearWeatherSnowBlowing.cjs");
const styles={linear:LinearWeatherSnowBlowing};
function SnowBlowing({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SnowBlowing=SnowBlowing;
