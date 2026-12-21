const {createElement}=require("react");
const {LinearWeatherCloudBolt}=require("../icons/LinearWeatherCloudBolt.cjs");
const styles={linear:LinearWeatherCloudBolt};
function CloudBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudBolt=CloudBolt;
