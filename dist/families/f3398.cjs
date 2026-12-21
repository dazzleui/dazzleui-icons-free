const {createElement}=require("react");
const {LinearWeatherCloudUpArrow}=require("../icons/LinearWeatherCloudUpArrow.cjs");
const styles={linear:LinearWeatherCloudUpArrow};
function CloudUpArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudUpArrow=CloudUpArrow;
