const {createElement}=require("react");
const {LinearWeatherCircleHeat}=require("../icons/LinearWeatherCircleHeat.cjs");
const styles={linear:LinearWeatherCircleHeat};
function CircleHeat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleHeat=CircleHeat;
