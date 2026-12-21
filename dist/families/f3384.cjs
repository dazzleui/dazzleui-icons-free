const {createElement}=require("react");
const {LinearWeatherCloudArrowDown}=require("../icons/LinearWeatherCloudArrowDown.cjs");
const styles={linear:LinearWeatherCloudArrowDown};
function CloudArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudArrowDown=CloudArrowDown;
