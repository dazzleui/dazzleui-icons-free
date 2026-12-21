const {createElement}=require("react");
const {LinearWeatherCloudSleet}=require("../icons/LinearWeatherCloudSleet.cjs");
const styles={linear:LinearWeatherCloudSleet};
function CloudSleet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudSleet=CloudSleet;
