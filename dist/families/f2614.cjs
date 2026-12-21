const {createElement}=require("react");
const {LinearEnergyRss}=require("../icons/LinearEnergyRss.cjs");
const styles={linear:LinearEnergyRss};
function Rss({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Rss=Rss;
