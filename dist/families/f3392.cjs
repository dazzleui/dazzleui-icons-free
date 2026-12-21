const {createElement}=require("react");
const {LinearWeatherCloudShowers}=require("../icons/LinearWeatherCloudShowers.cjs");
const styles={linear:LinearWeatherCloudShowers};
function CloudShowers({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudShowers=CloudShowers;
