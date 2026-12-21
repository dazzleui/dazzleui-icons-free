const {createElement}=require("react");
const {LinearWeatherCloudSnow}=require("../icons/LinearWeatherCloudSnow.cjs");
const styles={linear:LinearWeatherCloudSnow};
function CloudSnow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudSnow=CloudSnow;
