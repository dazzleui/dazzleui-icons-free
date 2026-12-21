const {createElement}=require("react");
const {LinearWeatherCloudSnowAlt}=require("../icons/LinearWeatherCloudSnowAlt.cjs");
const styles={linear:LinearWeatherCloudSnowAlt};
function CloudSnowAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudSnowAlt=CloudSnowAlt;
