const {createElement}=require("react");
const {LinearWeatherIcicles}=require("../icons/LinearWeatherIcicles.cjs");
const styles={linear:LinearWeatherIcicles};
function Icicles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Icicles=Icicles;
