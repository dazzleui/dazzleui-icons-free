const {createElement}=require("react");
const {LinearWeatherWater}=require("../icons/LinearWeatherWater.cjs");
const styles={linear:LinearWeatherWater};
function Water({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Water=Water;
