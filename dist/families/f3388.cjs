const {createElement}=require("react");
const {LinearWeatherCloudRainAlt1}=require("../icons/LinearWeatherCloudRainAlt1.cjs");
const styles={linear:LinearWeatherCloudRainAlt1};
function CloudRainAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudRainAlt1=CloudRainAlt1;
