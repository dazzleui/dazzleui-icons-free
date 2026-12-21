const {createElement}=require("react");
const {LinearHalloweenSpider}=require("../icons/LinearHalloweenSpider.cjs");
const styles={linear:LinearHalloweenSpider};
function Spider({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Spider=Spider;
