const {createElement}=require("react");
const {LinearWeatherCloudSunAlt}=require("../icons/LinearWeatherCloudSunAlt.cjs");
const styles={linear:LinearWeatherCloudSunAlt};
function CloudSunAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudSunAlt=CloudSunAlt;
