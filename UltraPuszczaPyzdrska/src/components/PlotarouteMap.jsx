const PlotarouteMap = () => {
    return (
      <div style={{ overflow: 'hidden', position: 'relative', paddingTop: '56.25%' }}>
        <iframe
          name="plotaroute_map_2970224"
          src="https://www.plotaroute.com/embedmap/3030471?units=km"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            width: '100%',
            height: '100%',
            border: '0',
          }}
          scrolling="no"
          allowFullScreen
          title="Mapa trasy biegu"
          loading="lazy"
        />
      </div>
    );
  };
  
  export default PlotarouteMap;
  