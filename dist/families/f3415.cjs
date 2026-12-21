const {createElement}=require("react");
const {LinearWeatherSnowAlt1}=require("../icons/LinearWeatherSnowAlt1.cjs");
const styles={linear:LinearWeatherSnowAlt1};
function SnowAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SnowAlt1=SnowAlt1;
