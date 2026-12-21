const {createElement}=require("react");
const {LinearWeatherDroplet}=require("../icons/LinearWeatherDroplet.cjs");
const styles={linear:LinearWeatherDroplet};
function Droplet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Droplet=Droplet;
