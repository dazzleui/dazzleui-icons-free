const {createElement}=require("react");
const {LinearWeatherEclipse}=require("../icons/LinearWeatherEclipse.cjs");
const styles={linear:LinearWeatherEclipse};
function Eclipse({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Eclipse=Eclipse;
