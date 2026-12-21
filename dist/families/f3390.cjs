const {createElement}=require("react");
const {LinearWeatherCloudRain}=require("../icons/LinearWeatherCloudRain.cjs");
const styles={linear:LinearWeatherCloudRain};
function CloudRain({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudRain=CloudRain;
