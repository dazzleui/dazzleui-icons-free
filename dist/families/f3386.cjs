const {createElement}=require("react");
const {LinearWeatherCloudFog}=require("../icons/LinearWeatherCloudFog.cjs");
const styles={linear:LinearWeatherCloudFog};
function CloudFog({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudFog=CloudFog;
