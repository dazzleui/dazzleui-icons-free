const {createElement}=require("react");
const {LinearWeatherMoonStars}=require("../icons/LinearWeatherMoonStars.cjs");
const styles={linear:LinearWeatherMoonStars};
function MoonStars({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoonStars=MoonStars;
