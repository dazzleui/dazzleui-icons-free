const {createElement}=require("react");
const {LinearWeatherCloudRainAlt}=require("../icons/LinearWeatherCloudRainAlt.cjs");
const styles={linear:LinearWeatherCloudRainAlt};
function CloudRainAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudRainAlt=CloudRainAlt;
